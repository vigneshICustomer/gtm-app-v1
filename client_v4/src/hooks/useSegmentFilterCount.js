import { useCallback } from 'react';
import _ from 'lodash';
import { getSagmentFilterCount } from '../services/audience';
import { getSchemaName } from '../helpers/utilFunctions';
import { useRecoilValue } from 'recoil';
import { selectedAudienceAtom } from '../store';
import { loginToken } from '../store/atoms/AuthUserAtoms';

export const useSegmentFilterCount = (setMatchedQueryDataCount, setIsCountloading) => {
  const selectedObject = useRecoilValue(selectedAudienceAtom);
  const jwtToken = useRecoilValue(loginToken)

  const getSegmentFilterCount = useCallback(async (sqlFromRules, filteredRulesData) => {
    if (!sqlFromRules) {
      return;
    }
    const payLoadData = [sqlFromRules];
    console.log("debounce func", sqlFromRules);

    if (_.isEmpty(payLoadData)) {
      return;
    }
    const reqObj = {
      payload: payLoadData,
      table_slug: selectedObject?.key,
      organisation: getSchemaName(jwtToken)
    };

    try {
      setIsCountloading(true);
      const sqlQueryData = await getSagmentFilterCount(reqObj);
      setMatchedQueryDataCount(sqlQueryData.data?.results?.rows[0].count);
    } catch (error) {
      console.error('Error fetching segment filter count:', error);
      setMatchedQueryDataCount(0);
    } finally {
      setIsCountloading(false);
    }
  }, [selectedObject, setMatchedQueryDataCount, setIsCountloading]);

  const debouncedGetSegmentFilterCount = useCallback(_.debounce(getSegmentFilterCount, 300), [getSegmentFilterCount]);

  return {
    debouncedGetSegmentFilterCount
  };
};
