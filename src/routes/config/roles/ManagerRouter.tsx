import { Route, Routes } from 'react-router';

import Main from '@/pages/main';
import routes from '@/routes';

export function ManagerRouter() {
  return (
    <Routes>
      <Route path={routes.main.path} element={<Main />}></Route>
      <Route path={routes.main.path} element={<Main />}></Route>
    </Routes>
  );
}
