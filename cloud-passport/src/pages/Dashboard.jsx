import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'aws-amplify/auth';
import { generateClient } from 'aws-amplify/api';
import Passport from './Passport';
import Guide from './Guide';
import Checkin from './Checkin';
import Stamps from './Stamps';
import SkillTree from './SkillTree';
import Community from './Community';
import Admin from './Admin';
import Archive from './Archive';
import EpShell from '../components/EpShell';

const CUSTOM_GET_USER = `
  query GetUser($id: ID!) {
    getUser(id: $id) {
      id
      archives
    }
  }
`;

export default function Dashboard({ user }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTerminated, setIsTerminated] = useState(false);
  const [hasArchives, setHasArchives] = useState(false);
  const navigate = useNavigate();

  const userEmail = user?.signInDetails?.loginId || '';
  const isGroupLeader = ['34675845@student.murdoch.edu.au'].includes(userEmail);

  useEffect(() => {
    async function checkArchives() {
      if(isGroupLeader) return; 
      try {
        const res = await generateClient().graphql({ query: CUSTOM_GET_USER, variables: { id: user.userId } });
        if (res.data.getUser?.archives) {
          const parsed = JSON.parse(res.data.getUser.archives);
          if (parsed.length > 0) setHasArchives(true);
        }
      } catch (err) { console.error(err); }
    }
    checkArchives();
  }, [user.userId, isGroupLeader]);

  if (isGroupLeader) return <Admin user={user} />;

  let pages = [
    { id: 'profile', label: 'Identity', component: <Passport user={user} onTerminated={() => setIsTerminated(true)} />, color: '#B052FF' },
    { id: 'network', label: 'Network', component: <Community />, color: '#0578FF' },
    { id: 'guide', label: 'Guide', component: <Guide />, color: '#6EE750' },
    { id: 'scanner', label: 'Scanner', component: <Checkin user={user} />, color: '#FF6200' },
    { id: 'stamps', label: 'Stamps', component: <Stamps user={user} />, color: '#FF4D8B' },
    { id: 'skills', label: 'Skills', component: <SkillTree tracksToShow={['Compute', 'Networking', 'Security', 'AI/ML', 'General']} />, color: '#0578FF' }
  ];

  if (hasArchives) {
    pages.push({ id: 'archive', label: 'Archive', component: <Archive />, color: '#9CA5B8' });
  }

  const active = isTerminated ? 0 : currentIndex;

  return (
    <EpShell
      tabs={isTerminated ? [] : pages}
      active={active}
      onSelect={setCurrentIndex}
      actions={isTerminated ? [] : [
        { label: 'Back to website', onClick: () => navigate('/home') },
        { label: 'Log out', kind: 'danger', onClick: async () => { await signOut(); window.location.reload(); } },
      ]}
    >
      {pages[active].component}
    </EpShell>
  );
}
