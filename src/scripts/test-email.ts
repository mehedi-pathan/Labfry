import dotenv from 'dotenv';
dotenv.config();

import { emailService } from '../services/emailService.ts';

async function testEmail() {
    console.log('Testing email service with config:', {
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        user: process.env.EMAIL_USER?.substring(0, 5) + '...',
        from: process.env.EMAIL_FROM
    });

    try {
        await emailService.sendVerificationEmail(
            'test@example.com',
            '123456',
            'Test User'
        );
        console.log('✅ Test email sent successfully');
    } catch (error) {
        console.error('❌ Test email failed:', error);
    }
    process.exit(0);
}

testEmail();