import avatar from '../../../assets/userAvatar.jpeg'

export const UserInfo = () => {
    return (
        <div className="flex items-center gap-2">
            <span className={'text-white'}>Gagun45</span>
            <img className={'h-12 rounded-full'} src={avatar} alt={'User avatar'}/>
        </div>
    );
};