export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Talk',
    description:
      'We discuss what you are trying to build, who will use it, and what actually needs to ship first.',
  },
  {
    step: '02',
    title: 'Plan',
    description:
      'I map out the scope, key screens, data structure, and a realistic milestone schedule.',
  },
  {
    step: '03',
    title: 'Build',
    description:
      'Steady development with weekly builds you can test on your own phone or browser.',
  },
  {
    step: '04',
    title: 'Launch',
    description:
      'End-to-end testing, store or web deployment, and clean handover of code and accounts.',
  },
  {
    step: '05',
    title: 'Support',
    description:
      'Post-launch fixes, OS updates, and measured improvements as real users come in.',
  },
];
