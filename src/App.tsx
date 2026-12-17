import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'

function App() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-muted p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Вход</CardTitle>
          <CardDescription>Мы отправим код подтверждения на почту</CardDescription>
        </CardHeader>
        <CardContent>
          <Input type="email" placeholder="you@example.com" />
        </CardContent>
        <CardFooter>
          <Button className="w-full">Получить код</Button>
        </CardFooter>
      </Card>
    </main>
  )
}

export default App
