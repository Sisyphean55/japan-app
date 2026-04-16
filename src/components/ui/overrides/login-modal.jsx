"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { useSession } from "next-auth/react";
import { LogOut } from "lucide-react";

export function LoginModal() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const { data: session, status } = useSession();

  const handleLogin = async () => {
    setLoading(true);
    setMessage("");
    const res = await signIn("email", {
      email,
      redirect: false, // 🔥 clave
    });

    setLoading(false);

    if (res?.ok) {
      setMessage("Te enviamos un link al email ✈️");
    } else {
      setMessage("Error o email no autorizado");
    }
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* TRIGGER */}
      <DialogTrigger asChild>
        <Button disabled={session && loading !== "loading"}>
          {session ? session.user.email : "Login" }
        </Button>
      </DialogTrigger>
      {/* MODAL */}
      <DialogContent className="p-0 border-none bg-transparent shadow-none max-w-sm">
        <DialogTitle className="hidden">Login</DialogTitle>
        <Card>
          <CardHeader>
            <CardTitle>Login</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Email</Label>
              <Input placeholder="tu@email.com" value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <Button onClick={handleLogin} disabled={loading} className="w-full">
              {loading ? <Spinner/> : "Enviar Magic Link"}
            </Button>
            {message && (
              <p className="text-sm text-muted-foreground">
                {message}
              </p>
            )}
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  );
}