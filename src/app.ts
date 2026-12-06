import { defineBlogCard } from './BlogCard';
import { fetcher } from './lib/utils';
import { notifyUpdate, type Notice } from './notify';
import { jsonToPosts, type JSONPost } from './post';
import { renderFromNow } from './render';
import { registerRerouter } from './reroute';
import { route } from './route';

export async function app(): Promise<void> {
  renderFromNow();
  const rootPath = /\/posts\/\d+/.test(window.location.pathname) ? '..' : '.';
  const posts = jsonToPosts(
    await fetcher<JSONPost[]>(`${rootPath}/posts.json`),
  );
  route(posts);
  registerRerouter(() => route(posts, true)); // ignore SSG and refresh
  defineBlogCard(posts);
  notifyUpdate(await fetcher<Notice[]>(`${rootPath}/about.json`));
}
