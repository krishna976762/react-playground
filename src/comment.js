export default  comments = [
  {
    id: 1,
    author: 'earlyBird',
    content: 'What a fantastic topic to discuss!',
    timestamp: '2025-09-30T08:00:00Z',
    votes: 42,
    replies: [
      {
        id: 2,
        author: 'stackLover',
        content: 'Definitely. Recursive rendering is 🔥.',
        timestamp: '2025-09-30T08:10:00Z',
        votes: 18,
        replies: [
          {
            id: 3,
            author: 'devDuck',
            content: 'I used recursion for my comment tree — it’s clean but tricky with state updates.',
            timestamp: '2025-09-30T08:12:00Z',
            votes: 12,
            replies: [
              {
                id: 4,
                author: 'bugHunter',
                content: 'Totally. React keys + performance optimizations are key!',
                timestamp: '2025-09-30T08:15:00Z',
                votes: 9,
                replies: [
                  {
                    id: 5,
                    author: 'loopGuru',
                    content: 'Ever tried virtualizing deeply nested threads?',
                    timestamp: '2025-09-30T08:20:00Z',
                    votes: 7,
                    replies: [
                      {
                        id: 6,
                        author: 'fiberWizard',
                        content: 'React Window or Lazy loading can really help.',
                        timestamp: '2025-09-30T08:25:00Z',
                        votes: 11,
                        replies: []
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            id: 7,
            author: 'casualCoder',
            content: 'I just flatten the tree and map over it. Easy peasy.',
            timestamp: '2025-09-30T08:17:00Z',
            votes: 3,
            replies: []
          }
        ]
      },
      {
        id: 8,
        author: 'oldTimerDev',
        content: 'Back in my day, we had to write our own virtual DOMs.',
        timestamp: '2025-09-30T08:11:00Z',
        votes: 25,
        replies: [
          {
            id: 9,
            author: 'historyBuff',
            content: 'Legend says your code still runs today.',
            timestamp: '2025-09-30T08:14:00Z',
            votes: 15,
            replies: []
          }
        ]
      }
    ]
  },
  {
    id: 10,
    author: 'uiJunkie',
    content: 'Anyone here using Zustand or Jotai for managing comment state?',
    timestamp: '2025-09-30T09:00:00Z',
    votes: 30,
    replies: [
      {
        id: 11,
        author: 'recoilFan',
        content: 'I tried Jotai — super light and works well for this use case!',
        timestamp: '2025-09-30T09:10:00Z',
        votes: 14,
        replies: []
      },
      {
        id: 12,
        author: 'reduxVeteran',
        content: 'Still on Redux here. Old habits die hard.',
        timestamp: '2025-09-30T09:15:00Z',
        votes: 9,
        replies: [
          {
            id: 13,
            author: 'contextKing',
            content: 'Ever tried combining Context API with useReducer?',
            timestamp: '2025-09-30T09:17:00Z',
            votes: 8,
            replies: [
              {
                id: 14,
                author: 'modernDev',
                content: 'That’s my go-to setup for comment threads!',
                timestamp: '2025-09-30T09:19:00Z',
                votes: 6,
                replies: []
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 15,
    author: 'quietObserver',
    content: 'Just here for the comments.',
    timestamp: '2025-09-30T10:00:00Z',
    votes: 5,
    replies: []
  }
];
