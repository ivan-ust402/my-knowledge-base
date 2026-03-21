import { ManagerRouter } from './roles/ManagerRouter';
import { UserRouter } from './roles/UserRouter';

export default function AppRouter() {
  // Dowork: Этот функционал реализую при создании админки
  const isManager = false;

  return isManager ? <ManagerRouter /> : <UserRouter />;
}
