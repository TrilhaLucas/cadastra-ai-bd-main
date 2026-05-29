<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// LOG DE DEPURAÇÃO
$input = file_get_contents("php://input");
file_put_contents('log.txt', "[" . date('Y-m-d H:i:s') . "] Dados recebidos: " . $input . PHP_EOL, FILE_APPEND);

// ... resto do seu código (header, PDO, etc)

// Configurações do Banco de Dados
$host = "localhost";
$port = "5432";
$dbname = "cadastraai";
$user = "postgres";
$password = "postgres";

try {
    $pdo = new PDO("pgsql:host=$host;port=$port;dbname=$dbname", $user, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die(json_encode(["error" => "Conexão falhou: " . $e->getMessage()]));
}

$method = $_SERVER['REQUEST_METHOD'];

// Lidar com o preflight do CORS
if ($method == "OPTIONS") {
    exit;
}

switch ($method) {
    case 'GET':
        // CONSULTAR
        $stmt = $pdo->query("SELECT * FROM funcionarios ORDER BY id ASC");
        echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
        break;

    case 'POST':
        // INSERIR
        $data = json_decode(file_get_contents("php://input"), true);
        $sql = "INSERT INTO funcionarios (nome, cpf, cargo, email) VALUES (?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        try {
            $stmt->execute([$data['nome'], $data['cpf'], $data['cargo'], $data['email']]);
            echo json_encode(["message" => "Funcionário inserido com sucesso"]);
        } catch (Exception $e) {
            http_response_code(400);
            echo json_encode(["error" => "Erro ao inserir: " . $e->getMessage()]);
        }
        break;

    case 'PUT':
        // ALTERAR
        $id = $_GET['id'] ?? null;
        $data = json_decode(file_get_contents("php://input"), true);
        if ($id) {
            $sql = "UPDATE funcionarios SET nome=?, cpf=?, cargo=?, email=? WHERE id=?";
            $stmt = $pdo->prepare($sql);
            $stmt->execute([$data['nome'], $data['cpf'], $data['cargo'], $data['email'], $id]);
            echo json_encode(["message" => "Funcionário atualizado"]);
        }
        break;

    case 'DELETE':
        // EXCLUIR
        $id = $_GET['id'] ?? null;
        if ($id) {
            $stmt = $pdo->prepare("DELETE FROM funcionarios WHERE id = ?");
            $stmt->execute([$id]);
            echo json_encode(["message" => "Funcionário excluído"]);
        }
        break;
}
?>