<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$siteUrl = 'https://assigmentsplus.in';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo json_encode([
        'name' => 'assignmentsplus-mcp',
        'version' => '1.0.0',
        'description' => 'Ethical academic tutoring, draft feedback, proofreading, and referencing coaching for Australia & UK students. Founded by Umesh Kumar.',
        'endpoint' => $siteUrl . '/api/mcp',
        'docs' => $siteUrl . '/llms.txt',
    ], JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
    exit;
}

$raw = file_get_contents('php://input');
$body = json_decode($raw ?: '', true);
if (!is_array($body)) {
    http_response_code(400);
    echo json_encode([
        'jsonrpc' => '2.0',
        'id' => null,
        'error' => ['code' => -32700, 'message' => 'Invalid JSON'],
    ]);
    exit;
}

$id = $body['id'] ?? null;
$method = $body['method'] ?? '';
$params = is_array($body['params'] ?? null) ? $body['params'] : [];

if ($method === 'initialize') {
    echo json_encode([
        'jsonrpc' => '2.0',
        'id' => $id,
        'result' => [
            'protocolVersion' => '2025-03-26',
            'serverInfo' => ['name' => 'assignmentsplus-mcp', 'version' => '1.0.0'],
            'capabilities' => ['tools' => (object)[]],
        ],
    ]);
    exit;
}

if ($method === 'tools/list') {
    echo json_encode([
        'jsonrpc' => '2.0',
        'id' => $id,
        'result' => [
            'tools' => [
                [
                    'name' => 'calculate_assignment_price',
                    'description' => 'Calculate instant ethical academic support estimate in AUD, GBP, NZD, USD, CAD, or INR.',
                    'inputSchema' => [
                        'type' => 'object',
                        'properties' => [
                            'assignmentType' => ['type' => 'string'],
                            'academicLevel' => ['type' => 'string'],
                            'wordCount' => ['type' => 'number'],
                            'deadline' => ['type' => 'string'],
                            'currency' => ['type' => 'string'],
                            'referralDiscount' => ['type' => 'boolean'],
                        ],
                        'required' => ['assignmentType', 'academicLevel', 'wordCount', 'deadline'],
                    ],
                ],
                [
                    'name' => 'get_founder_profile',
                    'description' => 'Return verified profile details for founder Umesh Kumar.',
                    'inputSchema' => ['type' => 'object', 'properties' => (object)[]],
                ],
            ],
        ],
    ]);
    exit;
}

if ($method === 'tools/call') {
    $name = $params['name'] ?? '';
    $args = is_array($params['arguments'] ?? null) ? $params['arguments'] : [];

    if ($name === 'calculate_assignment_price') {
        $baseAud = [
            'coursework' => 16.5, 'essay' => 18.15, 'lab_report' => 19.8,
            'research' => 21.78, 'nursing' => 22.5, 'law' => 24.0,
            'case_study' => 24.2, 'engineering' => 26.0, 'programming' => 26.62,
            'mba' => 27.5, 'dissertation' => 30.25, 'thesis' => 33.0,
        ];
        $levels = ['high_school' => 0.85, 'undergraduate' => 1.0, 'masters' => 1.35, 'phd' => 1.7];
        $deadlines = ['24_hours' => 1.6, '48_hours' => 1.4, '3_days' => 1.3, '5_days' => 1.2, '7_days' => 1.1, '14_days' => 1.0, '21_days' => 0.95];
        $currencies = [
            'AUD' => ['symbol' => '$', 'rate' => 1.0],
            'GBP' => ['symbol' => '£', 'rate' => 0.52],
            'NZD' => ['symbol' => '$', 'rate' => 1.07],
            'USD' => ['symbol' => '$', 'rate' => 0.66],
            'CAD' => ['symbol' => '$', 'rate' => 0.9],
            'INR' => ['symbol' => '₹', 'rate' => 55.0],
        ];

        $type = strtolower((string)($args['assignmentType'] ?? 'essay'));
        $level = strtolower((string)($args['academicLevel'] ?? 'undergraduate'));
        $deadline = strtolower((string)($args['deadline'] ?? '14_days'));
        $currCode = strtoupper((string)($args['currency'] ?? 'AUD'));
        $curr = $currencies[$currCode] ?? $currencies['AUD'];
        $referral = !empty($args['referralDiscount']);
        $isPpt = $type === 'ppt_presentation';
        $count = max($isPpt ? 1 : 250, min($isPpt ? 200 : 50000, (int)($args['wordCount'] ?? 2000)));
        $lvlM = $levels[$level] ?? 1.0;
        $dlM = $deadlines[$deadline] ?? 1.0;

        $calcAud = $isPpt
            ? (120.0 / 55.0) * $lvlM * $dlM * $count
            : ($baseAud[$type] ?? 18.15) * $lvlM * $dlM * ($count / 1000.0);

        $orig = round($calcAud * 1.25 * $curr['rate'], 2);
        $final = round(($referral ? $calcAud * 0.95 : $calcAud) * $curr['rate'], 2);

        $payload = [
            'assignmentType' => $type,
            'academicLevel' => $level,
            'deadline' => $deadline,
            'unit' => $isPpt ? 'slides' : 'words',
            'count' => $count,
            'currency' => isset($currencies[$currCode]) ? $currCode : 'AUD',
            'currencySymbol' => $curr['symbol'],
            'originalPrice' => $orig,
            'estimatedPrice' => $final,
            'savingsAmount' => round($orig - $final, 2),
            'discountPercent' => $referral ? 25 : 20,
            'orderUrl' => $siteUrl . '/contact/',
        ];

        echo json_encode([
            'jsonrpc' => '2.0',
            'id' => $id,
            'result' => ['content' => [['type' => 'text', 'text' => json_encode($payload, JSON_PRETTY_PRINT)]]],
        ], JSON_UNESCAPED_SLASHES);
        exit;
    }

    if ($name === 'get_founder_profile') {
        $payload = [
            'name' => 'Umesh Kumar',
            'alternateName' => 'Umesh Kumar Malik',
            'role' => 'Founder & Senior Content Writer',
            'location' => 'Bhiwani, Haryana, India',
            'profileUrl' => $siteUrl . '/umesh-kumar/',
            'linkedinUrl' => 'https://www.linkedin.com/in/umeshkumarmalik/',
            'sisterPlatform' => 'https://helpwithmyassignments.com/founder',
        ];
        echo json_encode([
            'jsonrpc' => '2.0',
            'id' => $id,
            'result' => ['content' => [['type' => 'text', 'text' => json_encode($payload, JSON_PRETTY_PRINT)]]],
        ], JSON_UNESCAPED_SLASHES);
        exit;
    }
}

http_response_code(400);
echo json_encode([
    'jsonrpc' => '2.0',
    'id' => $id,
    'error' => ['code' => -32601, 'message' => 'Unsupported method or tool'],
]);
