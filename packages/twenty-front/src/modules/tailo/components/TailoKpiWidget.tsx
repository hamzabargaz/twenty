import { useLingui } from '@lingui/react';
import { styled } from '@linaria/react';
import { type WidgetComponentProps } from '@tailo/react';
import { themeCssVariables } from 'twenty-ui/theme';

type TailoKpiWidgetProps = WidgetComponentProps;

const StyledKpi = styled.div`
  align-items: baseline;
  border-bottom: 1px solid ${themeCssVariables.border.color.light};
  display: flex;
  gap: ${themeCssVariables.spacing[3]};
  padding-block: ${themeCssVariables.spacing[3]};
  padding-inline: ${themeCssVariables.spacing[3]};
`;

const StyledValue = styled.span`
  color: ${themeCssVariables.font.color.primary};
  font-size: ${themeCssVariables.font.size.xl};
  font-weight: ${themeCssVariables.font.weight.semiBold};
`;

const StyledLabel = styled.span`
  color: ${themeCssVariables.font.color.tertiary};
  font-size: ${themeCssVariables.font.size.sm};
`;

// Stand-in for the real Kpi renderer (#25): one number with its label.
export const TailoKpiWidget = ({ props }: TailoKpiWidgetProps) => {
  const { i18n } = useLingui();
  const value =
    typeof props.value === 'number'
      ? new Intl.NumberFormat(i18n.locale).format(props.value)
      : '–';
  const label = typeof props.label === 'string' ? props.label : undefined;

  return (
    <StyledKpi>
      <StyledValue>{value}</StyledValue>
      {label && <StyledLabel>{label}</StyledLabel>}
    </StyledKpi>
  );
};
