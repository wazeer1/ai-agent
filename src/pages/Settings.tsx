import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Textarea, Input, Checkbox } from '@/components/forms'
import { Button } from '@/components/ui/Button'

export default function Settings() {
  const { user, updateProfile } = useAuth()
  const [bio, setBio] = useState(user?.profile?.bio ?? '')
  const [isSaving, setIsSaving] = useState(false)

  const onSave = async () => {
    setIsSaving(true)
    await updateProfile({ bio })
    setIsSaving(false)
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Settings</h1>
      <div className="max-w-lg space-y-4">
        <Input label="Full Name" value={user?.name || ''} disabled />
        <Input label="Email" value={user?.email || ''} disabled />
        <Textarea label="Bio" value={bio} onChange={e => setBio(e.target.value)} />
        <Checkbox label="Receive email notifications" defaultChecked={user?.preferences?.notificationsEnabled} />
        <Button onClick={onSave} loading={isSaving}>
          Save Changes
        </Button>
      </div>
    </div>
  )
}
