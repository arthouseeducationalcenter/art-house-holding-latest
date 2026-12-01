import nodemailer from 'nodemailer';

const smtpUser = process.env.NEXT_NODEMAILER_EMAIL?.trim();
const smtpPass = process.env.NEXT_NODEMAILER_PW?.replace(/\s+/g, '');

const smtpAuth = {
	user: smtpUser,
	pass: smtpPass,
};

export const transporter = nodemailer.createTransport({
	host: 'smtp.gmail.com',
	port: 465,
	secure: true,
	auth: smtpAuth,
	connectionTimeout: 20000,
	greetingTimeout: 15000,
	socketTimeout: 20000,
});

export const createAlternativeTransporter = () => {
	return nodemailer.createTransport({
		host: 'smtp.gmail.com',
		port: 587,
		secure: false,
		requireTLS: true,
		auth: smtpAuth,
		connectionTimeout: 20000,
		greetingTimeout: 15000,
		socketTimeout: 20000,
	});
};

export const testConnection = async () => {
	if (!smtpUser || !smtpPass) {
		const error = new Error('Missing NEXT_NODEMAILER_EMAIL or NEXT_NODEMAILER_PW');
		(error as Error & { code?: string }).code = 'EMISCONFIG';
		throw error;
	}

	try {
		await transporter.verify();
		return true;
	} catch (error) {
		try {
			const altTransporter = createAlternativeTransporter();
			await altTransporter.verify();
			return true;
		} catch (altError) {
			throw altError;
		}
	}
};
