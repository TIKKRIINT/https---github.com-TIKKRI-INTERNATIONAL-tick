import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { SupportForm } from "./support-form";

export default function SupportPage() {
  return (
    <div className="flex justify-center items-start pt-10">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>Service Request Tool</CardTitle>
          <CardDescription>
            Submit a support ticket and our AI will route it to the correct department.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SupportForm />
        </CardContent>
      </Card>
    </div>
  );
}
