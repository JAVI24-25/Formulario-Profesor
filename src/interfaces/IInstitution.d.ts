export interface IInstitution {
    id: string;
    name: string;
    createdAt: Date;
}
export interface IInstitutionCatalog {
    institutions: IInstitution[];
    addInstitution(name: string): IInstitution;
    findInstitution(name: string): IInstitution | undefined;
}
//# sourceMappingURL=IInstitution.d.ts.map