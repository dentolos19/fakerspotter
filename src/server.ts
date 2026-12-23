import handler, { createServerEntry } from "@tanstack/react-start/server-entry";

import { answerEarly } from "#/lib/http.server";

export default createServerEntry({
  fetch(request) {
    return answerEarly(request) ?? handler.fetch(request);
  },
});
