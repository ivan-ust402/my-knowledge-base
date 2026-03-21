// import { restApiUrl } from '@/config';
// import { setUnderConstructionVisible } from '@/redux/modules/createUnderConstructionModule/actions';
// import { AppDispatch } from '@/redux/store';

// export function getServerHealth(dispatch: AppDispatch) {
//   // useAsyncCallback при отсутствии соединения бесконечно вызывает сам себя поэтому fetch
//   fetch(`${restApiUrl}/health/global`)
//     .then((response) => response.json())
//     .then((result) => {
//       if (result.status === 'ok') {
//         dispatch(setUnderConstructionVisible(false));
//       } else {
//         dispatch(setUnderConstructionVisible(true));
//       }
//     })
//     .catch(() => {
//       dispatch(setUnderConstructionVisible(true));
//     });
// }
