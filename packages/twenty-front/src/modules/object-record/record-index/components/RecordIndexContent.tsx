import { getObjectPermissionsForObject } from '@/object-metadata/utils/getObjectPermissionsForObject';
import { RecordIndexContainer } from '@/object-record/record-index/components/RecordIndexContainer';
import { RecordIndexContainerContextStoreNumberOfSelectedRecordsEffect } from '@/object-record/record-index/components/RecordIndexContainerContextStoreNumberOfSelectedRecordsEffect';
import { RecordIndexEmptyStateNotShared } from '@/object-record/record-index/components/RecordIndexEmptyStateNotShared';
import { useRecordIndexContextOrThrow } from '@/object-record/record-index/contexts/RecordIndexContext';
import { RECORD_INDEX_DRAG_SELECT_BOUNDARY_CLASS } from '@/ui/utilities/drag-select/constants/RecordIndexDragSelectBoundaryClass';
import { styled } from '@linaria/react';
import { canAccessThroughAllRecordsOrRlsPermission } from 'twenty-shared/utils';

const StyledIndexContainer = styled.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`;

export const RecordIndexContent = () => {
  const { objectMetadataItem, objectPermissionsByObjectMetadataId } =
    useRecordIndexContextOrThrow();

  const hasObjectReadPermissions = canAccessThroughAllRecordsOrRlsPermission({
    objectRecordsPermissions: getObjectPermissionsForObject(
      objectPermissionsByObjectMetadataId,
      objectMetadataItem.id,
    ),
    operationType: 'read',
  });

  return (
    <StyledIndexContainer className={RECORD_INDEX_DRAG_SELECT_BOUNDARY_CLASS}>
      {hasObjectReadPermissions ? (
        <>
          <RecordIndexContainerContextStoreNumberOfSelectedRecordsEffect />
          <RecordIndexContainer />
        </>
      ) : (
        <RecordIndexEmptyStateNotShared />
      )}
    </StyledIndexContainer>
  );
};
