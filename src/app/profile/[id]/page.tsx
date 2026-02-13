import ProfilePage from '@/app/profile/page';

interface userPrams {
    params: Promise<{id: string}>,
}
export default async function UserProfilePage( {params}: userPrams){
    const { id } = await params;
    return <ProfilePage userId={id} />;
}