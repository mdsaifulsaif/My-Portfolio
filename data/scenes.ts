export type Scene = {
  name: string;
  title: string;
  text: string;
  file: string;
  /** From `at` seconds into the scene, these code lines are highlighted. */
  highlights: { at: number; lines: number[] }[];
  code: string;
};

/** Each scene lasts this long in public/demo.mp4. */
export const SCENE_SECONDS = 6;

export const scenes: Scene[] = [
  {
    name: "Sitebari",
    title: "Sitebari: a new order comes in",
    text: "The server saves it, lowers the stock and updates the dashboard live.",
    file: "orders.ts",
    highlights: [
      {
        at: 0,
        lines: [],
      },
      {
        at: 3,
        lines: [1],
      },
      {
        at: 3.6,
        lines: [2, 3],
      },
      {
        at: 4.2,
        lines: [4],
      },
      {
        at: 5.4,
        lines: [5],
      },
    ],
    code: `app.post('/orders', async (req, res) => {
  const order = await Order.create(req.body);
  await Stock.reduce(order.items);
  await Courier.book(order);
  io.emit('order:new', order);
  res.status(201).json(order);
});`,
  },
  {
    name: "MetaBari",
    title: "MetaBari: a top-up is approved",
    text: "One click moves money to the client’s wallet and clears the payment issue.",
    file: "topups.ts",
    highlights: [
      {
        at: 0,
        lines: [],
      },
      {
        at: 3.3,
        lines: [0, 1],
      },
      {
        at: 4.1,
        lines: [2],
      },
      {
        at: 4.7,
        lines: [3],
      },
      {
        at: 5.1,
        lines: [4],
      },
    ],
    code: `async function approveTopUp(request) {
  const { client, amount } = request;
  await Wallet.add(client, amount);
  await meta.updateLimit(client, amount);
  await alerts.clear(client);
  return notify(client, 'Top-up approved');
}`,
  },
  {
    name: "SyncBari",
    title: "SyncBari: WhatsApp chats arrive",
    text: "Each message goes to the right client and appears in the team’s inbox.",
    file: "whatsapp.ts",
    highlights: [
      {
        at: 0,
        lines: [],
      },
      {
        at: 2.4,
        lines: [1],
      },
      {
        at: 2.9,
        lines: [2],
      },
      {
        at: 3.4,
        lines: [3],
      },
      {
        at: 3.9,
        lines: [4],
      },
      {
        at: 5.2,
        lines: [5],
      },
    ],
    code: `app.post('/whatsapp', async (req, res) => {
  const message = readMessage(req.body);
  const client = await findClient(message);
  await Inbox.add(client, message);
  io.to(client.agent).emit('chat', message);
  res.sendStatus(200);
});`,
  },
  {
    name: "Mailbari",
    title: "Mailbari: a new email lands",
    text: "Spam is stopped first. Real mail is saved and shown right away.",
    file: "mailbox.ts",
    highlights: [
      {
        at: 0,
        lines: [],
      },
      {
        at: 2.4,
        lines: [1],
      },
      {
        at: 3.2,
        lines: [3],
      },
      {
        at: 4,
        lines: [4],
      },
      {
        at: 4.8,
        lines: [5],
      },
    ],
    code: `mailbox.on('new', async (mail) => {
  if (await isSpam(mail)) return;

  await Message.save(mail);
  io.to(mail.to).emit('mail:new', mail);
  await updateUnreadCount(mail.to);
});`,
  },
  {
    name: "DevSphere",
    title: "DevSphere: the best posts come first",
    text: "Posts are sorted by votes every time the page loads.",
    file: "posts.ts",
    highlights: [
      {
        at: 0,
        lines: [],
      },
      {
        at: 2.4,
        lines: [1],
      },
      {
        at: 3,
        lines: [2],
      },
      {
        at: 3.8,
        lines: [3, 4],
      },
      {
        at: 4.8,
        lines: [5],
      },
    ],
    code: `app.get('/posts', async (req, res) => {
  const posts = await Post.find()
    .sort({ votes: -1 })
    .limit(10)
    .populate('author');
  res.json(posts);
});`,
  },
];
