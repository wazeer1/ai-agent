import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Input, Textarea } from '@/components/forms'
import { Button } from '@/components/ui/Button'

export default function Profile() {
  const { user, updateProfile } = useAuth()
  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [bio, setBio] = useState(user?.profile?.bio ?? '')
  const [isSaving, setIsSaving] = useState(false)

  const onSave = async () => {
    setIsSaving(true)
    await updateProfile({ name, email, bio })
    setIsSaving(false)
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Profile</h1>
      <div className="max-w-md space-y-4">
        <Input label="Full Name" value={name} onChange={e => setName(e.target.value)} />
        <Input label="Email" value={email} onChange={e => setEmail(e.target.value)} disabled />
        <Textarea label="Bio" value={bio} onChange={e => setBio(e.target.value)} />
        <Button onClick={onSave} loading={isSaving}>
          Save Profile
        </Button>
      </div>
    </div>
  )
}
