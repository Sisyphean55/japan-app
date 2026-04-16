// app/api/auth/[...nextauth]/route.js

import NextAuth from "next-auth";
import EmailProvider from "next-auth/providers/email";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { PrismaClient } from "@prisma/client";
import { Resend } from "resend";
import { WHITELIST } from "@/lib/whitelist";

const prisma = new PrismaClient();
const resend = new Resend(process.env.RESEND_API_KEY);

const handler = NextAuth({
  adapter: PrismaAdapter(prisma),

  providers: [
    EmailProvider({
      from: process.env.EMAIL_FROM,

      async sendVerificationRequest({ identifier, url }) {
        await resend.emails.send({
          from: process.env.EMAIL_FROM,
          to: identifier,
          subject: "Login",
          html: `<a href="${url}">Entrar</a>`,
        });
      },
    }),
  ],

  callbacks: {
    async signIn({ user }) {
      return WHITELIST.includes(user.email);
    },
  },
});

export { handler as GET, handler as POST };