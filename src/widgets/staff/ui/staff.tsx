import type { StaffMember } from '~/entities/staff-member';
import { Button, Container, SectionHeading } from '~/shared/ui';

import { staffStyle } from './staff.style';
import { Portrait } from '~/features/portrait';

type StaffProps = {
  title: string;
  members: StaffMember[];
  showAll: { label: string; href: string };
};

export const Staff = ({ title, members, showAll }: StaffProps) => {
  const { root, heading, grid, more } = staffStyle();

  return (
    <Container as='section' id='staff' aria-labelledby='staff-title' className={root()}>
      <SectionHeading id='staff-title' title={title} className={heading()} />
      <ul className={grid()}>
        {members
          .filter((_, i) => i < 5)
          .map((member) => (
            <Portrait key={member.id} title={member.name} subtitle={member.role} photo={member.photo} />
          ))}
      </ul>
      <div className={more()}>
        <Button as='a' href={showAll.href} size='hero' variant='gold-outline'>
          {showAll.label}
        </Button>
      </div>
    </Container>
  );
};
