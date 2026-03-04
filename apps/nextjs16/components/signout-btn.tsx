'use client'
import { Button } from './ui/button'
import { SignOutServer } from '@/lib/auth/sign-out'

export default function SignOutButton() {
	return (
		<Button variant={'ghost'} className='h-6' onClick={() => SignOutServer()}>
			Logout
		</Button>
	)
}
