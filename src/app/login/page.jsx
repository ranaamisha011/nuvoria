import LoginForm from "@/components/auth/LoginForm";

export const metadata = {
  title: "Login | Nuvoria",
  description:
    "Login to your Nuvoria account."
};

export default function LoginPage() {

  return (
    <main>
      <LoginForm />
    </main>
  );
}