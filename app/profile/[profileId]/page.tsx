"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import * as accountClient from "../../account/client";
import * as followsClient from "../../follows/client";
import { useAccountContext, type User } from "../../account/AccountContext";
import useRequireLogin from "../../account/useRequireLogin";
import ProfileActivity from "../ProfileActivity";
import ProfileSummary from "../ProfileSummary";

// /profile/[id] — anyone's public profile (no email or phone). Chefs get a Follow button.
export default function PublicProfilePage() {
  const { profileId } = useParams<{ profileId: string }>();
  return <PublicProfile key={profileId} profileId={profileId} />;
}

function PublicProfile({ profileId }: { profileId: string }) {
  const { currentUser } = useAccountContext();
  const router = useRouter();
  const requireLogin = useRequireLogin();
  // undefined = still loading, null = not found
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [followers, setFollowers] = useState<User[]>([]);
  const [error, setError] = useState("");

  // Your own profile lives at /profile, where you can edit it.
  const isMe = currentUser?._id === profileId;
  useEffect(() => {
    if (isMe) router.replace("/profile");
  }, [isMe, router]);

  useEffect(() => {
    accountClient.findUserById(profileId).then(setUser).catch(() => setUser(null));
  }, [profileId]);

  useEffect(() => {
    if (user?.role !== "CHEF") return;
    followsClient.findFollowers(user._id).then(setFollowers).catch(() => setFollowers([]));
  }, [user]);

  const isFollowing = !!currentUser && followers.some((f) => f._id === currentUser._id);

  const toggleFollow = async () => {
    if (requireLogin("follow chefs") || !user) return;
    setError("");
    try {
      if (isFollowing) await followsClient.unfollowChef(user._id);
      else await followsClient.followChef(user._id);
      setFollowers(await followsClient.findFollowers(user._id));
      setUser({ ...user }); // new object so the activity below reloads its Followers list
    } catch (err) {
      setError(accountClient.errorMessage(err));
    }
  };

  if (user === undefined || isMe) return <p className="p-4">Loading…</p>;
  if (user === null) {
    return (
      <p className="p-4">
        There&apos;s no user with that id. <Link href="/" className="underline">Back home</Link>
      </p>
    );
  }

  return (
    <div id="profile-screen" className="card m-4 max-w-3xl">
      <ProfileSummary user={user} />
      {user.role === "CHEF" && (
        <div className="mt-3 flex items-center gap-3">
          <button id="follow-btn" type="button" onClick={toggleFollow} className="btn btn-primary">
            {isFollowing ? "Following ✓ (unfollow)" : "Follow"}
          </button>
          <span>
            {followers.length} {followers.length === 1 ? "follower" : "followers"}
          </span>
        </div>
      )}
      {error && <p role="alert" className="mt-2 text-tomato">{error}</p>}
      <ProfileActivity user={user} />
    </div>
  );
}
