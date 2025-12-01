import { AddBookmark, RemoveBookmark } from "./bookmarkApi"
import { signInApi } from "../api/auth/[...nextauth]/loginApi";

let token: string | undefined = undefined;

beforeEach(async () => {
    token = (await signInApi({
        email: process.env.TEST_EMAIL!,
        password: process.env.TEST_PASSWORD!
    }))?.accessToken;
    expect(token).toBeDefined();
});

afterEach(() => {
    token = undefined;
});

it('Calls the API to add a bookmark successfully', async () => {
    expect(await AddBookmark(process.env.TEST_JOBOFFER!, token)).toBeTruthy();
});

it('Calls the API to remove a bookmark successfully', async () => {
    expect(await RemoveBookmark(process.env.TEST_JOBOFFER!, token)).toBeTruthy();
});