import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async enviarCorreo(opciones: { para: string; asunto: string; cuerpo: string }): Promise<void> {
    await this.transporter.sendMail({
      from: `"Sistema de Reservas" <${process.env.SMTP_USER}>`,
      to: opciones.para,
      subject: opciones.asunto,
      text: opciones.cuerpo,
    });
  }
}
