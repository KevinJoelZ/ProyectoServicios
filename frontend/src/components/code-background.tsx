"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const codeSnippets = [
  { text: "const service = new TechnologyService();", color: "text-green-500" },
  { text: "await database.connect();", color: "text-emerald-500" },
  { text: "interface User { id: string; role: Role; }", color: "text-teal-500" },
  { text: "export async function handler(req: Request) {", color: "text-lime-500" },
  { text: "const response = await fetch('/api/services');", color: "text-green-600" },
  { text: "import { useState, useEffect } from 'react';", color: "text-emerald-600" },
  { text: "class ProjectManager extends BaseService {", color: "text-teal-600" },
  { text: "const encrypted = bcrypt.hash(password, 10);", color: "text-lime-600" },
  { text: "router.post('/login', authController.login);", color: "text-green-400" },
  { text: "type ServiceCategory = 'web' | 'mobile' | 'cloud';", color: "text-emerald-400" },
  { text: "const token = jwt.sign(payload, secret);", color: "text-teal-400" },
  { text: "@Entity() class Technician {", color: "text-lime-400" },
  { text: "@UseGuards(AuthGuard) async getProfile() {", color: "text-green-700" },
  { text: "const prisma = new PrismaClient();", color: "text-emerald-700" },
  { text: "app.use(helmet()); app.use(cors());", color: "text-teal-700" },
  { text: "function calculateProgress(project: Project) {", color: "text-lime-700" },
  { text: "const notification = new NotificationService();", color: "text-green-300" },
  { text: "export const metadata: Metadata = {", color: "text-emerald-300" },
  { text: "@Query(() => [Service]) getServices() {", color: "text-teal-300" },
  { text: "const validator = z.object({ email: z.string() });", color: "text-lime-300" },
  { text: "return await this.repository.findAll();", color: "text-green-800" },
  { text: "if (user.role === 'admin') {", color: "text-emerald-800" },
  { text: "throw new Error('Invalid credentials');", color: "text-teal-800" },
  { text: "console.log('Service started');", color: "text-lime-800" },
  { text: "const config = { port: 3000, env: 'prod' };", color: "text-green-900" },
];

export function CodeBackground() {
  const [mounted, setMounted] = useState(false);
  const [codes, setCodes] = useState<Array<{ id: number; text: string; color: string; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    setMounted(true);
    const generatedCodes = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      text: codeSnippets[i % codeSnippets.length].text,
      color: codeSnippets[i % codeSnippets.length].color,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: i * 0.25,
    }));
    setCodes(generatedCodes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" style={{ opacity: mounted ? 1 : 0 }}>
      {/* Elegant gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/5 via-white/10 to-purple-50/5 dark:from-indigo-950/5 dark:via-gray-900/10 dark:to-purple-950/5" />
      
      {/* Animated grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.01)_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      {/* Subtle radial gradient for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(99,102,241,0.02)_100%)]" />
      
      {codes.map((code) => (
        <motion.div
          key={code.id}
          initial={{ opacity: 0, y: -30, scale: 0.9 }}
          animate={{
            opacity: [0, 0.15, 0.15, 0],
            y: [code.y, code.y - 50, code.y - 100],
            scale: [0.9, 1, 1, 0.9],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            delay: code.delay,
            ease: "easeInOut",
          }}
          className="absolute font-mono text-sm"
          style={{
            left: `${code.x}%`,
            top: `${code.y}%`,
            fontFamily: 'var(--font-geist-mono)',
          }}
        >
          <span className={`${code.color}/25 dark:${code.color}/20 select-none drop-shadow-sm`}>
            {code.text}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
