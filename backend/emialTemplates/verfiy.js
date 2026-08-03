const buildVerifyEmailTemplate = ({
	name = 'there',
	verifyUrl,
	supportEmail = 'support@example.com',
	appName = 'FoodWeb',
	expiresInHours = 1
}) => {
	const safeVerifyUrl = verifyUrl || '#'

	const subject = `Verify your ${appName} account`;

	const text = `Hi ${name},\n\nWelcome to ${appName}! Please verify your email address by clicking the link below.\n\n${safeVerifyUrl}\n\nThis link expires in ${expiresInHours} hour(s). If you did not create this account, you can safely ignore this email.\n\nThanks,\n${appName} Team\n${supportEmail}`;

	const html = `
	<div style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6; color: #1f2937;">
		<h2 style="color: #111827;">Verify your email</h2>
		<p>Hi ${name},</p>
		<p>Welcome to <strong>${appName}</strong>! Please confirm your email address by clicking the button below.</p>
		<p style="margin: 24px 0;">
			<a href="${safeVerifyUrl}" style="background: #16a34a; color: #ffffff; padding: 12px 18px; border-radius: 6px; text-decoration: none; display: inline-block;">Verify Email</a>
		</p>
		<p>If the button doesn’t work, copy and paste this link into your browser:</p>
		<p><a href="${safeVerifyUrl}">${safeVerifyUrl}</a></p>
		<p>This link expires in <strong>${expiresInHours} hour(s)</strong>.</p>
		<p>If you did not create this account, you can safely ignore this email.</p>
		<p style="margin-top: 32px;">Thanks,<br />${appName} Team</p>
		<p style="font-size: 12px; color: #6b7280;">Need help? Contact us at ${supportEmail}</p>
	</div>
	`;

	return { subject, text, html };
};

export { buildVerifyEmailTemplate };
