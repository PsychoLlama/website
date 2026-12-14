import React from 'react';

export function ExternalLink(
  props: React.ComponentPropsWithoutRef<'a'>,
): React.ReactElement {
  const { rel = '' } = props;
  return <a {...props} rel={`noreferrer noopener ${rel}`} />;
}
