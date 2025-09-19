import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const activities = [
  {
    id: 1,
    user: 'You',
    action: 'have a bug that needs...',
    time: 'Just now',
    avatar: '/avatars/01.png',
    initials: 'Y'
  },
  {
    id: 2,
    user: 'Released',
    action: 'a new version',
    time: '59 minutes ago',
    avatar: '/avatars/02.png',
    initials: 'R'
  },
  {
    id: 3,
    user: 'Submitted',
    action: 'a bug',
    time: '12 hours ago',
    avatar: '/avatars/03.png',
    initials: 'S'
  },
  {
    id: 4,
    user: 'Modified',
    action: 'a data in Page X',
    time: 'Today, 11:59 AM',
    avatar: '/avatars/04.png',
    initials: 'M'
  },
  {
    id: 5,
    user: 'Deleted',
    action: 'a page in Project X',
    time: 'Feb 2, 2023',
    avatar: '/avatars/05.png',
    initials: 'D'
  }
]

const contacts = [
  { name: 'Natali Craig', avatar: '/avatars/natali.png', initials: 'NC' },
  { name: 'Drew Cano', avatar: '/avatars/drew.png', initials: 'DC' },
  { name: 'Orlando Diggs', avatar: '/avatars/orlando.png', initials: 'OD' },
  { name: 'Andi Lane', avatar: '/avatars/andi.png', initials: 'AL' },
  { name: 'Kate Morrison', avatar: '/avatars/kate.png', initials: 'KM' },
  { name: 'Koray Okumus', avatar: '/avatars/koray.png', initials: 'KO' },
]

export function ActivityFeed() {
  return (
    <div className="space-y-6">
      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Activities</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3">
              <Avatar className="w-8 h-8">
                <AvatarImage src={activity.avatar} alt={activity.user} />
                <AvatarFallback className="text-xs">{activity.initials}</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <p className="text-sm">
                  <span className="font-medium">{activity.user}</span>{' '}
                  <span className="text-muted-foreground">{activity.action}</span>
                </p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Contacts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {contacts.map((contact, index) => (
            <div key={index} className="flex items-center gap-3 hover:bg-muted/50 p-2 rounded-lg transition-colors">
              <Avatar className="w-8 h-8">
                <AvatarImage src={contact.avatar} alt={contact.name} />
                <AvatarFallback className="text-xs">{contact.initials}</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium">{contact.name}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}