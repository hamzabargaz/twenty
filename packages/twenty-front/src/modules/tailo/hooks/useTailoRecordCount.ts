import { useFindManyRecords } from '@/object-record/hooks/useFindManyRecords';
import { type RecordGqlOperationFilter } from 'twenty-shared/types';

type UseTailoRecordCountParams = {
  objectNameSingular: string;
  filter?: RecordGqlOperationFilter;
};

// Undefined while loading.
export const useTailoRecordCount = ({
  objectNameSingular,
  filter,
}: UseTailoRecordCountParams) => {
  const { totalCount } = useFindManyRecords({
    objectNameSingular,
    filter,
    limit: 1,
    recordGqlFields: { id: true },
  });

  return totalCount;
};
