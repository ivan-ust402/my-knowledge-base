import { compile } from 'path-to-regexp';

export const algorithmsPaths = {
  algorithms: {
    path: '/algorithms',
  },
  algorithmsDetail: (() => {
    const pathRule = '/algorithms/details/:algorithmId';
    const urlCreator = compile(pathRule, { encode: encodeURIComponent });

    return {
      path: pathRule,
      createUrl: (algorithmId: string) => urlCreator({ algorithmId }),
    };
  })(),
};
