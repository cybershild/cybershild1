<?php
session_start();
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/../database/db.php';

$action = $_GET['action'] ?? '';
$input = json_decode(file_get_contents('php://input'), true) ?? $_POST;

function logAudit(PDO $pdo, ?int $userId, string $type, string $details): void {
    $ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
    $stmt = $pdo->prepare("INSERT INTO audit_logs (user_id, action_type, ip_address, details) VALUES (?, ?, ?, ?)");
    $stmt->execute([$userId, $type, $ip, $details]);
}

try {
    if ($action === 'auth') {
        $email = strtolower(trim($input['email'] ?? ''));
        $password = $input['password'] ?? '';

        if (!$email || !$password) {
            echo json_encode(['status' => 'error', 'message' => 'يرجى إدخال البريد الإلكتروني وكلمة المرور']);
            exit;
        }

        $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
        $stmt->execute([$email]);
        $user = $stmt->fetch();

        if ($user) {
            if (!password_verify($password, $user['password_hash'])) {
                echo json_encode(['status' => 'error', 'message' => 'كلمة المرور غير صحيحة']);
                exit;
            }
            $_SESSION['user_id'] = (int)$user['user_id'];
            logAudit($pdo, (int)$user['user_id'], 'LOGIN', 'User signed in');
        } else {
            $name = explode('@', $email)[0];
            $hash = password_hash($password, PASSWORD_DEFAULT);
            $ins = $pdo->prepare("INSERT INTO users (full_name, email, password_hash, role, xp_points) VALUES (?, ?, ?, 'student', 50)");
            $ins->execute([$name, $email, $hash]);
            $newId = (int)$pdo->lastInsertId();
            $_SESSION['user_id'] = $newId;

            $pdo->prepare("INSERT INTO notifications (user_id, title, message) VALUES (?, ?, ?)")
                ->execute([$newId, 'مرحباً بك في CyberShield', 'تم إنشاء حسابك الخاص وتفعيل مساحة بياناتك المستقلة.']);
            $pdo->prepare("INSERT IGNORE INTO user_badges (user_id, badge_id) VALUES (?, 1)")
                ->execute([$newId]);
            logAudit($pdo, $newId, 'REGISTER', 'New account created');

            $stmt = $pdo->prepare("SELECT * FROM users WHERE user_id = ?");
            $stmt->execute([$newId]);
            $user = $stmt->fetch();
        }

        unset($user['password_hash']);
        echo json_encode(['status' => 'ok', 'user' => $user]);
        exit;
    }

    if ($action === 'logout') {
        session_unset();
        session_destroy();
        echo json_encode(['status' => 'ok']);
        exit;
    }

    if ($action === 'my_data') {
        $userId = (int)($_SESSION['user_id'] ?? 0);
        if ($userId <= 0) {
            echo json_encode(['status' => 'guest', 'user' => null]);
            exit;
        }

        $uStmt = $pdo->prepare("SELECT user_id, full_name, email, role, xp_points, created_at FROM users WHERE user_id = ?");
        $uStmt->execute([$userId]);
        $userData = $uStmt->fetch();

        $pStmt = $pdo->prepare("SELECT * FROM user_progress WHERE user_id = ?");
        $pStmt->execute([$userId]);

        $rStmt = $pdo->prepare("SELECT * FROM quiz_results WHERE user_id = ? ORDER BY attempted_at DESC");
        $rStmt->execute([$userId]);

        $tStmt = $pdo->prepare("SELECT * FROM user_tasks WHERE user_id = ? ORDER BY task_id DESC");
        $tStmt->execute([$userId]);

        $nStmt = $pdo->prepare("SELECT * FROM user_notes WHERE user_id = ? ORDER BY updated_at DESC");
        $nStmt->execute([$userId]);

        $ubStmt = $pdo->prepare("SELECT * FROM user_badges WHERE user_id = ?");
        $ubStmt->execute([$userId]);

        $notifStmt = $pdo->prepare("SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 15");
        $notifStmt->execute([$userId]);

        $logStmt = $pdo->prepare("SELECT * FROM audit_logs WHERE user_id = ? ORDER BY created_at DESC LIMIT 15");
        $logStmt->execute([$userId]);

        echo json_encode([
            'status' => 'ok',
            'user' => $userData,
            'user_progress' => $pStmt->fetchAll(),
            'quiz_results' => $rStmt->fetchAll(),
            'user_tasks' => $tStmt->fetchAll(),
            'user_notes' => $nStmt->fetchAll(),
            'user_badges' => $ubStmt->fetchAll(),
            'notifications' => $notifStmt->fetchAll(),
            'audit_logs' => $logStmt->fetchAll()
        ]);
        exit;
    }

    $userId = (int)($_SESSION['user_id'] ?? 0);
    if ($userId <= 0) {
        echo json_encode(['status' => 'error', 'message' => 'يجب تسجيل الدخول أولاً']);
        exit;
    }

    if ($action === 'complete_module') {
        $moduleId = (int)$input['module_id'];
        $pdo->prepare("INSERT INTO user_progress (user_id, module_id, is_completed, progress_percent)
                       VALUES (?, ?, 1, 100.00)
                       ON DUPLICATE KEY UPDATE is_completed = 1, progress_percent = 100.00")
            ->execute([$userId, $moduleId]);
        $pdo->prepare("UPDATE users SET xp_points = xp_points + 40 WHERE user_id = ?")->execute([$userId]);
        logAudit($pdo, $userId, 'COMPLETE_MODULE', "Completed module {$moduleId}");
        echo json_encode(['status' => 'ok']);
        exit;
    }

    if ($action === 'save_quiz') {
        $quizId = (int)$input['quiz_id'];
        $score = (int)$input['score'];
        $pct = (float)$input['percentage'];
        $pdo->prepare("INSERT INTO quiz_results (user_id, quiz_id, score, percentage) VALUES (?, ?, ?, ?)")
            ->execute([$userId, $quizId, $score, $pct]);
        $pdo->prepare("UPDATE users SET xp_points = xp_points + ? WHERE user_id = ?")
            ->execute([(int)round($pct / 2), $userId]);
        logAudit($pdo, $userId, 'QUIZ_ATTEMPT', "Quiz {$quizId} score {$pct}%");
        echo json_encode(['status' => 'ok']);
        exit;
    }

    if ($action === 'add_task') {
        $title = trim($input['title'] ?? '');
        $prio = $input['priority'] ?? 'Medium';
        $due = ($input['due_date'] ?? '') ?: null;
        $pdo->prepare("INSERT INTO user_tasks (user_id, title, priority, due_date) VALUES (?, ?, ?, ?)")
            ->execute([$userId, $title, $prio, $due]);
        logAudit($pdo, $userId, 'CREATE_TASK', "Added task: {$title}");
        echo json_encode(['status' => 'ok']);
        exit;
    }

    if ($action === 'toggle_task') {
        $taskId = (int)$input['task_id'];
        $pdo->prepare("UPDATE user_tasks SET is_done = 1 - is_done WHERE task_id = ? AND user_id = ?")
            ->execute([$taskId, $userId]);
        logAudit($pdo, $userId, 'TOGGLE_TASK', "Toggled task {$taskId}");
        echo json_encode(['status' => 'ok']);
        exit;
    }

    if ($action === 'add_note') {
        $title = trim($input['title'] ?? '');
        $tag = trim($input['tag'] ?? 'General');
        $content = trim($input['content'] ?? '');
        $pdo->prepare("INSERT INTO user_notes (user_id, title, tag, content) VALUES (?, ?, ?, ?)")
            ->execute([$userId, $title, $tag, $content]);
        logAudit($pdo, $userId, 'CREATE_NOTE', "Saved note: {$title}");
        echo json_encode(['status' => 'ok']);
        exit;
    }

    echo json_encode(['status' => 'error', 'message' => 'Unknown action']);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}
