import handler, { createServerEntry } from "@tanstack/react-start/server-entry";

import { preflight, secureResponse } from "#/lib/http.server";

export default createServerEntry({
  async fetch(request) {
    return secureResponse(preflight(request) ?? (await handler.fetch(request)));
  },
});
