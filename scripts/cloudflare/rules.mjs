// Desired Cloudflare security state for mad-ben.dev. Edit here, review the plan, then apply.
// Free plan limits: 5 custom WAF rules, 1 rate limiting rule (10 s window, 10 s block).

export const PREFIX = "mad-ben: ";

const WEB_HOSTS = '(http.host in {"mad-ben.dev" "www.mad-ben.dev"})';

export const SETTINGS = {
  ssl: "strict",
  min_tls_version: "1.2",
  always_use_https: "on",
  security_level: "medium",
  browser_check: "on",
  tls_1_3: "on",
  automatic_https_rewrites: "on",
};

export const BOT_FIGHT_MODE = true;

export const CUSTOM_RULES = [
  {
    // Zone-wide: nothing on any subdomain serves these.
    description: `${PREFIX}block scanner and secret-file paths`,
    action: "block",
    expression: `(http.request.uri.path contains "/.env" or http.request.uri.path contains "/.git" or http.request.uri.path contains "/wp-admin" or http.request.uri.path contains "/wp-login" or http.request.uri.path contains "/xmlrpc.php" or http.request.uri.path contains "/phpmyadmin" or http.request.uri.path contains "/vendor/phpunit")`,
  },
  {
    // The portfolio is read-only. Subdomains are excluded because they may need other methods.
    description: `${PREFIX}block unexpected HTTP methods on the web host`,
    action: "block",
    expression: `${WEB_HOSTS} and not (http.request.method in {"GET" "HEAD" "OPTIONS"})`,
  },
];

// Path only: the free plan limits which fields a rate limiting rule may match, so this covers the whole zone.
export const RATE_LIMIT_RULES = [
  {
    description: `${PREFIX}slow request bursts to protect the free daily quota`,
    action: "block",
    expression: `(starts_with(http.request.uri.path, "/"))`,
    ratelimit: {
      characteristics: ["cf.colo.id", "ip.src"],
      period: 10,
      requests_per_period: 100,
      mitigation_timeout: 10,
    },
  },
];

export const LIMITS = { http_request_firewall_custom: 5, http_ratelimit: 1 };
