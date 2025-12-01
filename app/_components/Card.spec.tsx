/**
 * @jest-environment jsdom
 */

import { render, screen } from '@testing-library/react'
import { Card } from './Card';
import { JobOffer } from '../_lib/JobOffer';
import { SessionProvider, useSession } from 'next-auth/react';
jest.mock("next-auth/react");

const offer: JobOffer = {
    applicantsCount: 0,
    average_rating: 0,
    categories: ["Category 1", "Category 2"],
    createdAt: "2025-12-01T19:40:00.000Z",
    datePosted: "2025-12-01T19:40:00.000Z",
    deadline: "2025-12-01T19:40:00.000Z",
    description: "Test card.",
    endDate: "2025-12-01T19:40:00.000Z",
    id: "X",
    idealCandidate: "Test.",
    isBookmarked: true,
    isRolling: true,
    location: ["Test Location"],
    logoUrl: "https://res.cloudinary.com/dtt1wnvfb/image/upload/v1701954159/photo_2023-12-07%2016.02.23.jpeg.jpg",
    opType: "",
    orgEmail: "test@test.org",
    orgID: "X",
    orgName: "Test Org",
    orgPrimaryPhone: "123567890",
    requiredSkills: ["Skill 1", "Skill 2"],
    requirements: "A.B.C.",
    responsibilities: "X",
    startDate: "2025-12-01T19:40:00.000Z",
    status: "Test",
    title: "Test Card",
    total_reviews: 12,
    updatedAt: "2025-12-01T19:40:00.000Z",
    viewsCount: 10,
    whenAndWhere: "Test when and where."
};

it('Bookmark toggle should not show if not logged in.', async () => {

    (useSession as jest.Mock).mockReturnValueOnce({
        status: "unauthenticated",
        data: null
    });

    render(
        <Card bookmarked={true} loading={false} onToggle={async () => { }} offer={offer} />
    );

    expect(screen.queryByRole("button")).toBeNull();
});

it('Bookmark toggle should show if logged in.', async () => {

    (useSession as jest.Mock).mockReturnValueOnce({
        status: "authenticated",
        data: { user: "test-user", accessToken: "test-token" }
    });

    render(
        <Card bookmarked={true} loading={false} onToggle={async () => { }} offer={offer} />
    );

    expect(screen.queryByRole("button")).toBeDefined();
});

it('Bookmark toggle should not show if loading.', async () => {

    (useSession as jest.Mock).mockReturnValueOnce({
        status: "authenticated",
        data: { user: "test-user", accessToken: "test-token" }
    });

    render(
        <Card bookmarked={true} loading={true} onToggle={async () => { }} offer={offer} />
    );

    expect(screen.queryByRole("button")).toBeNull();
});

it('Card should be rendered correctly if bookmarked.', async () => {

    (useSession as jest.Mock).mockReturnValueOnce({
        status: "authenticated",
        data: { user: "test-user", accessToken: "test-token" }
    });

    const element = render(
        <Card bookmarked={true} loading={false} onToggle={async () => { }} offer={offer} />
    );

    expect(element.baseElement).toMatchSnapshot();
});

it('Card should be rendered correctly if not bookmarked.', async () => {

    (useSession as jest.Mock).mockReturnValueOnce({
        status: "authenticated",
        data: { user: "test-user", accessToken: "test-token" }
    });

    const element = render(
        <Card bookmarked={false} loading={false} onToggle={async () => { }} offer={offer} />
    );

    expect(element.baseElement).toMatchSnapshot();
});

it('Card should be rendered correctly if loading.', async () => {

    (useSession as jest.Mock).mockReturnValueOnce({
        status: "authenticated",
        data: { user: "test-user", accessToken: "test-token" }
    });

    const element = render(
        <Card bookmarked={true} loading={true} onToggle={async () => { }} offer={offer} />
    );


    expect(element.baseElement).toMatchSnapshot();
});

it('Bookmark toggle should work on click.', async () => {

    (useSession as jest.Mock).mockReturnValueOnce({
        status: "authenticated",
        data: { user: "test-user", accessToken: "test-token" }
    });

    let result = false;

    render(
        <Card bookmarked={true} loading={false} onToggle={async () => { result = true; }} offer={offer} />
    );

    screen.queryByRole("button")?.click();

    expect(result).toBeTruthy();    
});

