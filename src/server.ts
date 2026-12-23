import handler, { createServerEntry } from "@tanstack/react-start/server-entry";

import { answerEarly, secureResponse } from "#/lib/http.server";

export default createServerEntry({
  async fetch(request) {
    return secureResponse(answerEarly(request) ?? (await handler.fetch(request)));
  },
});
