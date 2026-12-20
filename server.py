import asyncio
import os

import websockets


async def handler(websocket):
    async for message in websocket:
        await websocket.send(message)


async def main():
    port = int(os.environ.get("PORT", "10000"))
    async with websockets.serve(handler, "0.0.0.0", port):
        print(f"Listening on 0.0.0.0:{port}", flush=True)
        await asyncio.Future()


if __name__ == "__main__":
    asyncio.run(main())
