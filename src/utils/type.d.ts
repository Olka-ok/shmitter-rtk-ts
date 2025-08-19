export interface TypeProps {
    size: string;
}

export interface StatsProps {
    followers: number;
    following: number;
}

export interface StateProps {
    statsType: keyof StatsProps;
    sum: number;
}