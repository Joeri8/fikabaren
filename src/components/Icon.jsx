import { ArrowLeft, AtSign, Camera, HelpCircle, Menu, Minus, Plus, ShoppingBag, Trash2, Users, X } from 'lucide-react'

const icons = { ArrowLeft, AtSign, Camera, HelpCircle, Menu, Minus, Plus, ShoppingBag, Trash2, Users, X }

// Generisk ikonkomponent så att vi kan skriva <Icon name="Coffee" />
export default function Icon({ name, size = 20, ...props }) {
  const Component = icons[name] || HelpCircle
  return <Component size={size} {...props} />
}
