const buildResetEmailTemplate = ({
	name = 'there',
	resetUrl,
	supportEmail = 'support@example.com',
	appName = 'FoodWeb',
	expiresInHours = 1
}) => {
	const safeResetUrl = resetUrl || '#'

	const subject = `Reset your ${appName} password`;

	const text = `Hi ${name},\n\nWe received a request to reset your ${appName} password. Click the link below to set a new password:\n\n${safeResetUrl}\n\nThis link expires in ${expiresInHours} hour(s). If you did not request a password reset, you can safely ignore this email.\n\nThanks,\n${appName} Team\n${supportEmail}`;

	const html = `
	<div style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6; color: #1f2937;">
		<h2 style="color: #111827;">Reset your password</h2>
		<p>Hi ${name},</p>
		<p>We received a request to reset your <strong>${appName}</strong> password. Click the button below to set a new password.</p>
		<p style="margin: 24px 0;">
			<a href="${safeResetUrl}" style="background: #2563eb; color: #ffffff; padding: 12px 18px; border-radius: 6px; text-decoration: none; display: inline-block;">Reset Password</a>
		</p>
		<p>If the button doesn’t work, copy and paste this link into your browser:</p>
		<p><a href="${safeResetUrl}">${safeResetUrl}</a></p>
		<p>This link expires in <strong>${expiresInHours} hour(s)</strong>.</p>
		<p>If you did not request a password reset, you can safely ignore this email.</p>
		<p style="margin-top: 32px;">Thanks,<br />${appName} Team</p>
		<p style="font-size: 12px; color: #6b7280;">Need help? Contact us at ${supportEmail}</p>
	</div>
	`;

	return { subject, text, html };
};

export { buildResetEmailTemplate };
