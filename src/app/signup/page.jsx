import SignupForm from "@/components/auth/SignupForm";

export const metadata = {
  title: "Create Account | Nuvoria",
  description:
    "Create your Nuvoria account."
};

export default function SignupPage() {

  return (
    <main>
      <SignupForm />
    </main>
  );
}