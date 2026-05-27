import UserCard from '../../components/Usercard';
import CardContainer from '../../components/CardContainer';
import Button from '../../components/Button';

const users = [
  {
    id: 1,
    name: 'Ana Tecsup',
    email: 'ana.tecsup@ejemplo.com',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    id: 2,
    name: 'Alexander Tecsup',
    email: 'alexander.tecsup@ejemplo.com',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    id: 3,
    name: 'María Tecsup',
    email: 'maria.tecsup@ejemplo.com',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen p-8 app-root">
      <div className="shooting-stars" aria-hidden="true" />
      <div className="max-w-6xl mx-auto relative">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-extrabold text-white/95">Usuarios</h1>
          <div className="flex items-center gap-4">
            <Button className="shadow-xl">Nuevo usuario</Button>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((u) => (
            <CardContainer key={u.id} title={u.name} className="p-0">
              <UserCard name={u.name} email={u.email} image={u.image} />
            </CardContainer>
          ))}
        </div>
      </div>
    </main>
  );
}