import React, { useMemo } from 'react';
import { useNametag } from 'utils/hooks/useNametag';
import { Tooltip } from '@cfxjs/sirius-next-common/dist/components/Tooltip';
import externallinkIcon from 'images/nametag/externallink.svg';
import verifiedIcon from 'images/nametag/verified.svg';
import warningIcon from 'images/nametag/warning.svg';
import { getLabelInfo } from '@cfxjs/sirius-next-common/dist/components/AddressContainer/label';
import { useTranslation } from 'react-i18next';
import { translations } from 'locales/i18n';
import { Link } from '@cfxjs/sirius-next-common/dist/components/Link';
import { StyledLabelWrapper } from './layouts';

interface NametagProps {
  address: string;
  hideVerifiedLabel?: boolean;
}

const Nametag = ({ address, hideVerifiedLabel = false }: NametagProps) => {
  const { t } = useTranslation();
  const nametags = useNametag([address]);
  const nametag = nametags[address];
  // Older nametag records can return an empty string for labels.
  const labels = (Array.isArray(nametag?.labels) ? nametag.labels : []).filter(
    label => !hideVerifiedLabel || label !== 'Verified',
  );
  const nameTag = nametag?.nameTag;
  const { label: labelOfNametag } = useMemo(
    () => getLabelInfo(nameTag, 'nametag'),
    [nameTag],
  );

  let tag = (
    <StyledLabelWrapper show={!!labelOfNametag}>
      # {labelOfNametag}
    </StyledLabelWrapper>
  );

  if (nametag?.website) {
    tag = (
      <Link
        href={
          nametag?.website.startsWith('http')
            ? nametag?.website
            : `https://${nametag?.website}`
        }
        target="__blank"
      >
        <StyledLabelWrapper show={!!labelOfNametag}>
          # {labelOfNametag}{' '}
          <img
            src={externallinkIcon}
            style={{ marginLeft: '4px' }}
            alt="external-link-icon"
          ></img>
        </StyledLabelWrapper>
      </Link>
    );
  }

  return (
    <>
      {labelOfNametag && (
        <Tooltip
          title={
            <>
              <div>
                {t(translations.nametag.tip)} {nametag?.nameTag}
              </div>
              <div style={{ whiteSpace: 'pre-line' }}>{nametag?.desc}</div>
            </>
          }
        >
          {tag}
        </Tooltip>
      )}

      {labels.map(label => (
        <StyledLabelWrapper
          key={label}
          show
          color={nametag?.caution ? '#E15C56' : ''}
          backgroundColor={nametag?.caution ? '#FBEBEB' : ''}
          bordered={!!nametag?.caution}
        >
          <img
            src={nametag?.caution ? warningIcon : verifiedIcon}
            style={{ marginRight: '6px' }}
            alt="status-icon"
          ></img>
          {label}
        </StyledLabelWrapper>
      ))}
    </>
  );
};

export default Nametag;
