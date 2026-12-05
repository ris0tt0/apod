import { ApodIDB, type ApodItem } from '../db';
import { getApiDateString } from '../utils';
import { getBasic } from './api';

const cache = new Map<string, Promise<ApodItem>>();

export function fetchJSONForDateData(date: string) {
  if (!cache.has(date)) {
    cache.set(date, getJSONForDate(date));
  }
  const result = cache.get(date);
  if (result === undefined) throw Error('caches is broke');
  return result;
}

export const getJSONForDate = async (date: string) => {
  const db = await ApodIDB.getInstance();
  const dateData = await db.getData([date]);

  if (dateData && dateData.length === 1 && dateData[0] !== null) {
    return dateData[0] as ApodItem;
  } else {
    const apiString = getApiDateString(date);
    if (apiString !== null) {
      const result = await getBasic(apiString);

      await db.setData([result.data]);

      return result.data as ApodItem;
    } else {
      throw Error(`unknown api response: ${date}`);
    }
  }
};
