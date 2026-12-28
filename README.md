# n8n-nodes-upnext

**Verified by n8n.** Install it from the nodes panel on n8n Cloud and self-hosted n8n.

This is an n8n community node for [UpNext](https://upnext.io). It lets you publish posts and Reels to many Facebook Pages from your n8n workflows: add posts to the queue of a Page Group, post next or now, schedule them, put the link in the first comment, and change how many posts a group publishes per day.

UpNext connects your Facebook Pages once with Meta's official login. Your workflow only needs an UpNext API key: no Meta developer app, no App Review and no Page access tokens to refresh.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/sustainable-use-license/) workflow automation platform.

[Installation](#installation) · [Operations](#operations) · [Credentials](#credentials) · [Compatibility](#compatibility) · [Usage](#usage) · [Resources](#resources)

## Installation

This node is verified by n8n, so you can install it from the editor on **n8n Cloud** and **self-hosted n8n**:

1. Open the nodes panel (**+**) and search for **UpNext**.
2. Click **Install**. The instance owner or an admin installs it once for everyone.

On older self-hosted versions, open **Settings → Community nodes → Install** and enter `n8n-nodes-upnext`. See the [community nodes installation guide](https://docs.n8n.io/integrations/community-nodes/installation/).

## Operations

**Post**

- Create: add a link, text or image post (up to 10 images) to a Page Group or to selected Pages. When: add to queue, post next, post now or schedule.
- Get: get a post and its status on each Page (queued, published with the Facebook link, or failed with the reason).

**Reel**

- Create: publish a Reel from a public MP4 link on a Page Group or selected Pages.
- Get: get a Reel and its status on each Page.

**Page Group**

- Get Many: list your Page Groups with their Pages and posts per day.
- Get: get one Page Group.
- Set Posts Per Day: change how many posts per day a group publishes (1 to 24). UpNext plans the new times with Auto times.

**Page**

- Get Many: list the Facebook Pages connected to UpNext.

Post options: first comment, link placement (post text or first comment), custom link preview, link domain, link tracking, delay between Pages, auto-delete and an Idempotency Key so a retried request never creates a second post.

## Credentials

1. Sign up at [upnext.io](https://upnext.io) and connect your Facebook Pages.
2. In UpNext, open **Tools → API** and create a key. It is shown only once.
3. In n8n, create an **UpNext API** credential and paste the key (it starts with `upn_`).

The API is available on every UpNext plan, including the Free plan (1,000 requests per month), and during the free trial. Limits: 60 requests per minute per key and 500 posts per 24 hours per workspace.

## Compatibility

Tested with n8n 2.x. Works on n8n Cloud and self-hosted n8n.

## Usage

A common workflow: **RSS Feed Trigger → UpNext (Post: Create)**. Map the article title to **Message** and the article URL to **Link** and to **Options → Idempotency Key**, and choose your Page Group. Each new article goes to the group's queue and is published on every Page of the group at the group's time slots.

For an image post, add the image URL: UpNext puts the link in the first comment automatically.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- [UpNext API documentation](https://upnext.io/api/)
- [Automate Facebook Pages with n8n (guide and free template)](https://upnext.io/facebook-n8n-automation/)

## Version history

### 0.1.1
Package renamed to `n8n-nodes-upnext` (the scoped name could not be executed by n8n).

### 0.1.0

Initial release: Post (create, get), Reel (create, get), Page Group (get many, get, set posts per day), Page (get many).
