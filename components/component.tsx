import { Tabs, TabsContent } from "@/components/ui/tabs"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Component() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background">
      <Tabs defaultValue="signup">
        <TabsContent value="signup">
          <div className="max-w-md w-full space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Create an Account</CardTitle>
                <CardDescription>Enter your details to get started.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="John Doe" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="m@example.com" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" required />
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Sign Up</Button>
              </CardFooter>
            </Card>
            <div className="text-center text-sm text-muted-foreground">
              By signing up, you agree to our{" "}
              <Link href="#" className="underline underline-offset-4" prefetch={false}>
                Terms of Service
              </Link>
              and{" "}
              <Link href="#" className="underline underline-offset-4" prefetch={false}>
                Privacy Policy
              </Link>
              .
            </div>
          </div>
        </TabsContent>
        <TabsContent value="signin">
          <div className="max-w-md w-full space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Sign In</CardTitle>
                <CardDescription>
                  Enter your email and password to access your account.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="m@example.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" required />
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Sign In</Button>
              </CardFooter>
            </Card>
            <div className="text-center text-sm text-muted-foreground">
              <Link href="#" className="underline underline-offset-4" prefetch={false}>
                Forgot password?
              </Link>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="account">
          <div className="max-w-md w-full space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Account</CardTitle>
                <CardDescription>Update your profile information.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="John Doe" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="m@example.com" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" required />
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Save Changes</Button>
              </CardFooter>
            </Card>
            <div className="text-center text-sm text-muted-foreground">
              <Link href="#" className="underline underline-offset-4" prefetch={false}>
                Delete Account
              </Link>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
