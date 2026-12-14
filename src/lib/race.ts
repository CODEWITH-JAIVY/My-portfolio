// Simulate two clients and a single seat, with a deterministic arrival order.
export function race(protectedMode: boolean, step: number) {
  const state = ["Ready", "Ready"];
  let reserved = false;
  const canRead = [false, false];
  function read(client: number) {
    canRead[client] = !reserved;
    state[client] = reserved ? "Seat unavailable" : "Reads available";
  }
  function commit(client: number) {
    if (!canRead[client]) return;
    reserved = true;
    state[client] = "Booked";
  }
  if (step >= 1) state.fill("Request sent");
  if (step >= 2) {
    read(0);
    if (protectedMode) state[1] = "Waiting for access";
    else read(1);
  }
  if (step >= 3) {
    commit(0);
    if (protectedMode) state[1] = "Checking again";
    else state[1] = "Still sees available";
  }
  if (step >= 4) {
    if (protectedMode) read(1);
    commit(1);
  }
  return state;
}
