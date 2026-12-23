export type Scene = {
  name: string;
  title: string;
  text: string;
  file: string;
  /** Seconds into the scene when the code starts and finishes typing. Default [0.15, 1.35]. */
  typing?: [number, number];
  /** From `at` seconds into the scene, these code lines are highlighted and `log` is printed. */
  highlights: { at: number; lines: number[]; log?: string }[];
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
      { at: 3, lines: [1], log: "POST /orders  Nusrat Jahan, ৳2,450" },
      { at: 3.6, lines: [2, 3], log: "stock −1, courier booked: Pathao" },
      { at: 4.2, lines: [4], log: "order:new → dashboard" },
      { at: 5.4, lines: [5], log: "201 Created  48 ms" },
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
      { at: 3.3, lines: [0, 1], log: "approve top-up: Northbay Travel, $500" },
      { at: 4.1, lines: [2], log: "wallet $460 → $960" },
      { at: 4.7, lines: [3], log: "Meta spend limit raised" },
      { at: 5.1, lines: [4], log: "payment issue cleared" },
      { at: 5.5, lines: [5], log: "client notified" },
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
      { at: 2.4, lines: [1], log: "POST /whatsapp  from Nadia Rahman" },
      { at: 2.7, lines: [2], log: "client: Nadia Living" },
      { at: 3, lines: [3], log: "saved to inbox" },
      { at: 3.3, lines: [4], log: "chat → team inbox" },
      { at: 4.2, lines: [5], log: "200 OK  31 ms" },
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
    typing: [0.05, 0.5],
    highlights: [
      { at: 0.55, lines: [1], log: "spam check passed" },
      { at: 0.75, lines: [3], log: "saved: Contract for January" },
      { at: 0.95, lines: [4], log: "mail:new → inbox" },
      { at: 1.15, lines: [5], log: "unread: 3" },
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
    typing: [0.05, 0.5],
    highlights: [
      { at: 0.55, lines: [1], log: "GET /posts" },
      { at: 0.8, lines: [2], log: "sorted by votes" },
      { at: 1, lines: [3, 4], log: "top 10 with authors" },
      { at: 1.2, lines: [5], log: "200 OK  4 posts" },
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
