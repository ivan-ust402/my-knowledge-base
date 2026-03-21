import { algorithmsPaths, authPaths } from './paths';

const routes = {
  main: {
    path: '/'
  },
  ...algorithmsPaths,
  ...authPaths,
}

export default routes;