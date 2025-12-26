import avatar from '../../../assets/userAvatar.png'

export const UserInfo = () => {
    return (
        <div className="flex items-center gap-2">
            <span className={'text-white'}>username</span>
            <img className={'h-12'} src={avatar} alt={'User avatar'}/>
        </div>
    );
};