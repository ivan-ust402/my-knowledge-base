import { Route, Routes } from 'react-router';

import Main from '@/pages/main';
import routes from '@/routes';

export function UserRouter() {
  return (
    <Routes>
      <Route path={routes.main.path} element={<Main />}></Route>
    </Routes>
  );
}
