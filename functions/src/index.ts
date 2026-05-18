import * as functions from "firebase-functions";
import * as nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "@gmail.com",
    pass: "",
  },
});

export const sendConfirmationEmail = functions.https.onCall(async (data: any) => {
  const {email, name} = data;

  try {
    await transporter.sendMail({
      from: "Curso Nacional de Responsáveis de Jovens - Soka Gakkai Portugal",
      to: email,
      subject: "Sua Inscrição no Curso Nacional de Responsáveis de Jovens está Confirmada 🎉",
      html: `
        <h2>Olá ${name}!</h2>
        <h3>Parabéns por esta grande vitória! ✨</h3>
        <p>Estamos muito felizes em tê-lo conosco no Curso Nacional de Responsáveis de Jovens - Soka Gakkai Portugal</p>
        <p>A sua inscrição foi confirmada com sucesso 🙌🏾</p>

        <p>Em breve, enviaremos mais informações sobre o curso e os próximos passos. Fique atento ao seu email! 📧</p>
        <p>Se tiver alguma dúvida, não hesite em nos contactar ou contactar o responsável da sua Área 🤝</p>

        <h4>Venceremos juntos! Josho Portugal! 🇵🇹⭐️</h4>
      `,
    });

    return {success: true};
  } catch (error) {
    console.error(error);
    throw new functions.https.HttpsError(
      "internal",
      "Erro ao enviar email"
    );
  }
});
