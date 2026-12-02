import { attachDatabasePool } from "@neon/functions";
import { parseTriggerDelivery } from "@neon/functions/triggers";
import nodemailer from "nodemailer";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL!, max: 5 });
attachDatabasePool(pool);

const transporter = nodemailer.createTransport({
	host: process.env.SMTP_HOST!,
	port: Number(process.env.SMTP_PORT || 587),
	secure: false,
	auth: {
		user: process.env.SMTP_MAIL!,
		pass: process.env.SMTP_PASSWORD!,
	},
});

const SITE_URL = "https://www.lightcms.me";
const DOCS_URL = "https://www.lightcms.me/docs/getting-started-with-lightcms";
const BLOG_URL = "https://blogs.lightcms.me";
const DEMO_URL = "https://www.lightcms.me/demo";
const GITHUB_URL = "https://github.com/light-cms";
const FEEDBACK_URL = "https://app.youform.com/forms/smwrhikc";

const FONT =
	"-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const MONO =
	"'JetBrains Mono',ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";

const escapeHtml = (value: string): string =>
	value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#39;");

/** A `from` that shows a name in the inbox instead of a bare address. */
const withSenderName = (address: string): string =>
	address.includes("<") ? address : `LightCMS <${address}>`;

export function renderWelcomeEmail(name: string | null): {
	subject: string;
	text: string;
	html: string;
} {
	const displayName = name?.trim() ?? "";
	const intro = displayName
		? `Hi ${displayName} — thanks for signing up. We're glad you're here.`
		: `Thanks for signing up. We're glad you're here.`;

	const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Welcome to LightCMS</title>
<style>
	@media (prefers-color-scheme: dark) {
		.page { background-color: #09090b !important; }
		.card { background-color: #18181b !important; border-color: #27272a !important; }
		.divider { background-color: #27272a !important; }
		.mark { background-color: #fafafa !important; color: #18181b !important; }
		.text-primary { color: #fafafa !important; }
		.text-body { color: #d4d4d8 !important; }
		.text-muted { color: #a1a1aa !important; }
		.link { color: #fafafa !important; }
		.btn { background-color: #fafafa !important; }
		.btn-link { color: #18181b !important; }
	}
</style>
</head>
<body class="page" style="margin:0;padding:0;background-color:#f4f4f5;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="page" style="background-color:#f4f4f5;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" class="card" style="width:100%;max-width:560px;background-color:#ffffff;border:1px solid #e4e4e7;border-radius:14px;">

<tr><td style="padding:26px 30px 22px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0">
<tr>
<td class="mark" width="30" height="30" align="center" valign="middle" style="width:30px;height:30px;background-color:#18181b;border-radius:8px;font-family:${MONO};font-size:16px;line-height:30px;font-weight:700;color:#ffffff;">#</td>
<td class="text-primary" style="padding-left:11px;font-family:${FONT};font-size:16px;font-weight:600;letter-spacing:-0.01em;color:#18181b;">LightCMS</td>
</tr>
</table>
</td></tr>

<tr><td class="divider" style="height:1px;background-color:#f4f4f5;font-size:1px;line-height:1px;">&nbsp;</td></tr>

<tr><td style="padding:28px 30px 0;">
<h1 class="text-primary" style="margin:0 0 16px;font-family:${FONT};font-size:25px;line-height:1.3;font-weight:600;letter-spacing:-0.02em;color:#18181b;">Welcome to LightCMS</h1>
<p class="text-body" style="margin:0 0 14px;font-family:${FONT};font-size:15px;line-height:1.65;color:#3f3f46;">${escapeHtml(intro)}</p>
<p class="text-body" style="margin:0;font-family:${FONT};font-size:15px;line-height:1.65;color:#3f3f46;">Your posts are saved straight into your repo as Markdown, frontmatter and all. No database to run, nothing else to configure.</p>
</td></tr>

<tr><td style="padding:24px 30px 0;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0">
<tr><td class="btn" style="background-color:#18181b;border-radius:9px;">
<a class="btn-link" href="${FEEDBACK_URL}" style="display:inline-block;padding:12px 22px;font-family:${FONT};font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;">Tell us what you think</a>
</td></tr>
</table>
</td></tr>

<tr><td class="text-muted" style="padding:14px 30px 0;font-family:${FONT};font-size:13px;line-height:1.6;color:#71717a;">Suggestions, bugs or grievances — all welcome. It is a short form.</td></tr>

<tr><td style="padding:26px 30px 0;font-family:${FONT};font-size:14px;line-height:1.9;">
<span class="text-muted" style="color:#71717a;">Start here:</span><br>
<a class="link" href="${DOCS_URL}" style="color:#18181b;text-decoration:underline;">Getting started with LightCMS</a><br>
<a class="link" href="${DEMO_URL}" style="color:#18181b;text-decoration:underline;">Try the live editor</a><br>
<a class="link" href="${BLOG_URL}" style="color:#18181b;text-decoration:underline;">Read our blog</a><br>
<a class="link" href="${GITHUB_URL}" style="color:#18181b;text-decoration:underline;">Star us on GitHub</a>
</td></tr>

<tr><td class="text-body" style="padding:26px 30px 30px;font-family:${FONT};font-size:15px;line-height:1.65;color:#3f3f46;">Happy writing,<br>The LightCMS team</td></tr>

<tr><td class="divider" style="height:1px;background-color:#f4f4f5;font-size:1px;line-height:1px;">&nbsp;</td></tr>

<tr><td class="text-muted" style="padding:20px 30px 26px;font-family:${FONT};font-size:12px;line-height:1.7;color:#71717a;">
You are receiving this because you created a LightCMS account.<br>
<a class="link" href="${SITE_URL}" style="color:#71717a;text-decoration:underline;">lightcms.me</a> &nbsp;·&nbsp;
<a class="link" href="${DOCS_URL}" style="color:#71717a;text-decoration:underline;">Docs</a> &nbsp;·&nbsp;
<a class="link" href="${BLOG_URL}" style="color:#71717a;text-decoration:underline;">Blog</a> &nbsp;·&nbsp;
<a class="link" href="${GITHUB_URL}" style="color:#71717a;text-decoration:underline;">GitHub</a> &nbsp;·&nbsp;
<a class="link" href="${FEEDBACK_URL}" style="color:#71717a;text-decoration:underline;">Contact</a>
</td></tr>

</table>
</td></tr>
</table>
</body>
</html>`;

	const text = `${intro}

Your posts are saved straight into your repo as Markdown, frontmatter and all. No database to run, nothing else to configure.

Suggestions, bugs or grievances — all welcome. It is a short form:
${FEEDBACK_URL}

Getting started: ${DOCS_URL}
Live editor: ${DEMO_URL}
Blog: ${BLOG_URL}
GitHub: ${GITHUB_URL}

Happy writing,
The LightCMS team

---
You are receiving this because you created a LightCMS account.
${SITE_URL}`;

	return { subject: "Welcome to LightCMS", text, html };
}

async function ensureGreetedTable() {
	await pool.query(
		`CREATE TABLE IF NOT EXISTS greeted_users (
			user_id text PRIMARY KEY,
			greeted_at timestamptz NOT NULL DEFAULT now()
		)`,
	);
}

async function greetNewUsers() {
	await ensureGreetedTable();

	const { rows } = await pool.query(
		`SELECT u.id, u.email, u.name
		 FROM "user" u
		 LEFT JOIN greeted_users g ON g.user_id = u.id
		 WHERE g.user_id IS NULL`,
	);

	const results: Array<{
		id: string;
		email: string;
		status: string;
		error?: string;
	}> = [];

	for (const u of rows as Array<{
		id: string;
		email: string;
		name: string | null;
	}>) {
		try {
			const { subject, text, html } = renderWelcomeEmail(u.name);
			await transporter.sendMail({
				from: withSenderName(process.env.SMTP_MAIL!),
				to: u.email,
				subject,
				text,
				html,
			});
			await pool.query(
				`INSERT INTO greeted_users (user_id) VALUES ($1) ON CONFLICT (user_id) DO NOTHING`,
				[u.id],
			);
			results.push({ id: u.id, email: u.email, status: "sent" });
		} catch (err) {
			results.push({
				id: u.id,
				email: u.email,
				status: "error",
				error: String(err),
			});
		}
	}

	return {
		total: rows.length,
		sent: results.filter((r) => r.status === "sent").length,
		failed: results.filter((r) => r.status === "error").length,
		results,
	};
}

export default {
	async fetch(request: Request): Promise<Response> {
		const url = new URL(request.url);

		if (request.method === "GET" && url.pathname === "/health") {
			return new Response(JSON.stringify({ ok: true }), {
				headers: { "content-type": "application/json" },
			});
		}

		if (request.method !== "POST") {
			return new Response("Method not allowed", { status: 405 });
		}

		// Authenticated trigger delivery from Neon.
		const parsed = await parseTriggerDelivery(request);
		if (parsed.ok) {
			const summary = await greetNewUsers();
			return new Response(
				JSON.stringify({
					ok: true,
					trigger: parsed.invocation.type,
					...summary,
				}),
				{ headers: { "content-type": "application/json" } },
			);
		}

		// Manual invocation for testing/operations, gated by a shared secret.
		const secret = process.env.GREET_SECRET;
		const provided = request.headers.get("x-greet-secret");
		if (secret && provided && provided === secret) {
			const summary = await greetNewUsers();
			return new Response(
				JSON.stringify({ ok: true, manual: true, ...summary }),
				{
					headers: { "content-type": "application/json" },
				},
			);
		}

		const status = parsed.error === "invalid_body" ? 400 : 401;
		return new Response(parsed.error, { status });
	},
};
